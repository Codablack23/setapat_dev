import { useCallback, useContext, useEffect, useState } from "react"
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext"
import { designPlans, designTypes } from "@/app/constants"
import { getConversionByDefaultUnit, getDefaultDesignType, getDesignTypeDetails } from "@/app/constants/designTypes"
import { NewOrderPageSetUp, UnitsType } from "@/lib/interfaces"
import { Orientation } from "../interfaces"
import useModal from "@/hooks/useModal"

export default function usePageSetup(pageNumber: number) {
	const [designClassConfirmation,openConfirmation,closeConfirmation] = useModal()
    const { pageSetup, newOrder,updateCurrentPage, setShowPageErr, removePage } = useContext(OneOffOrderContext)

    // Get current page setup based on index or fallback to first page
    const getPageSetupDetails = useCallback(() => {
        const page = pageSetup.find((_, index) => index + 1 === pageNumber)
        return page || pageSetup[0]
    }, [pageSetup, pageNumber])

    const currentPage = getPageSetupDetails()
    const [currentPageSetup, setCurrentPageSetup] = useState(currentPage)
    const [pageEdit, setPageEdit] = useState(false)
    const [stagedDesignType,setStagedDesignType] = useState<string|null>(null)
    const [stagedDesignClass,setStagedDesignClass] = useState<string|null>(null)
    const [stagedDesignPrice,setStagedDesignPrice] = useState<string|null>(null)

    // Util to update current page setup locally and in context
    const handleUpdatePageSetup = (pageSetupUpdate: Partial<NewOrderPageSetUp>) => {
        const updatedPageSetup = {
            ...currentPageSetup,
            ...pageSetupUpdate,
        }

        setCurrentPageSetup(updatedPageSetup)
        updateCurrentPage(pageNumber, updatedPageSetup)
    }

    // Update selected design type and update page with its details
    const updateDesignType = (designType: string) => {
        const selectedDesignType = designTypes.find(type => type.name === designType)
        const firstPageSetup = pageSetup[0]
        if (!selectedDesignType) return

        const { _unit, _paperType, _width, _height, _name, _class } = getDesignTypeDetails(selectedDesignType)

        // Block A1 type if needed
        if (_class === "A1") {
            setShowPageErr(true)
            return
        }

        if(pageSetup.length > 0 && ( newOrder.class != _class)){

            const price = designPlans[newOrder.designPackage].price[_class] ?? designPlans[newOrder.designPackage].price.A

            openConfirmation()
            setStagedDesignType(designType)
            setStagedDesignClass(_class)
            setStagedDesignPrice(price.toLocaleString())
            return;
        }

        handleUpdatePageSetup({
            width: _width,
            unit: _unit,
            height: _height,
            paperType: _paperType,
            designType: _name,
            orientation:_width > _height ? "landscape" :"portrait"
        })
    }
    const selectDesignType = () => {

        if(!stagedDesignType){
            closeConfirmation()
            return;
        }

        const selectedDesignType = designTypes.find(type => type.name === stagedDesignType)
        if (!selectedDesignType) return

        const { _unit, _paperType, _width, _height, _name, _class } = getDesignTypeDetails(selectedDesignType)

        handleUpdatePageSetup({
            width: _width,
            unit: _unit,
            height: _height,
            paperType: _paperType,
            designType: _name,
            orientation:_width > _height ? "landscape" :"portrait"
        })
        closeConfirmation()
    }

    // Update paper type and auto-set corresponding dimensions if not custom
    const updatePaperType = (paper: string) => {
        if (paper.toLowerCase() === "custom") {
            handleUpdatePageSetup({ paperType: paper })
            return
        }

        const selectedDesignType = designTypes.find(type => type.name === currentPageSetup.designType)
        if (!selectedDesignType) return

        const { _paperSizes } = getDesignTypeDetails(selectedDesignType)
        const _paper = _paperSizes.find(size => size.slug === paper)
        if (!_paper) return

        const dimensions = _paper.dimensions[currentPageSetup.unit]
        if (!dimensions) return

        const [w, h] = dimensions
        handleUpdatePageSetup({ width: w, height: h, paperType: _paper.slug })
    }

    // Convert to a different unit system, handling custom vs. fixed paper sizes
    const updateUnit = (designUnit: UnitsType) => {
        const selectedDesignType = designTypes.find(type => type.name === currentPageSetup.designType)
        const conversion = getConversionByDefaultUnit(designUnit, currentPageSetup.unit)

        if (currentPageSetup.paperType === "custom") {
            handleUpdatePageSetup({
                width: (parseFloat(currentPageSetup.width as string) * conversion).toFixed(2),
                height: (parseFloat(currentPageSetup.height as string) * conversion).toFixed(2),
                unit: designUnit,
            })
            return
        }

        if (!selectedDesignType) return

        const { _units, _paperSizes } = getDesignTypeDetails(selectedDesignType)
        if (!_units.includes(designUnit)) return

        const _paper = _paperSizes.find(size => size.slug === currentPageSetup.paperType)
        if (!_paper) return

        const dimensions = _paper.dimensions[designUnit]
        if (!dimensions) return

        const [w, h] = dimensions
        handleUpdatePageSetup({ width: w, height: h, unit: designUnit })
    }

    // Get detailed design configuration options for current page
    const getDesignOptions = () => {
        const selectedDesignType = designTypes.find(type => type.name === currentPageSetup.designType)
        return selectedDesignType ? getDesignTypeDetails(selectedDesignType) : getDefaultDesignType()
    }

    // Update width and determine orientation and paper type
    const setWidth = (width: number | string) => {
        const height = currentPageSetup.height;
        const widthVal = parseFloat(width.toString()) || 0;
        const heightVal = parseFloat(height.toString()) || 0;
        
        const orientation = heightVal > widthVal ? "portrait" : "landscape";

        let paperType = "custom";
        const selectedDesignType = designTypes.find(type => type.name === currentPageSetup.designType);
        
        if (selectedDesignType) {
            const { _paperSizes } = getDesignTypeDetails(selectedDesignType);
            const matchedSize = _paperSizes.find(size => {
                const dims = size.dimensions[currentPageSetup.unit];
                if (!dims) return false;
                const [w, h] = dims;
                const matchNormal = parseFloat(w.toString()) === widthVal && parseFloat(h.toString()) === heightVal;
                const matchInverted = parseFloat(h.toString()) === widthVal && parseFloat(w.toString()) === heightVal;
                return matchNormal || matchInverted;
            });
            if (matchedSize) {
                paperType = matchedSize.slug;
            }
        }

        handleUpdatePageSetup({ width, orientation, paperType });
    }

    // Update height and determine orientation and paper type
    const setHeight = (height: number | string) => {
        const width = currentPageSetup.width;
        const widthVal = parseFloat(width.toString()) || 0;
        const heightVal = parseFloat(height.toString()) || 0;
        
        const orientation = heightVal > widthVal ? "portrait" : "landscape";

        let paperType = "custom";
        const selectedDesignType = designTypes.find(type => type.name === currentPageSetup.designType);
        
        if (selectedDesignType) {
            const { _paperSizes } = getDesignTypeDetails(selectedDesignType);
            const matchedSize = _paperSizes.find(size => {
                const dims = size.dimensions[currentPageSetup.unit];
                if (!dims) return false;
                const [w, h] = dims;
                const matchNormal = parseFloat(w.toString()) === widthVal && parseFloat(h.toString()) === heightVal;
                const matchInverted = parseFloat(h.toString()) === widthVal && parseFloat(w.toString()) === heightVal;
                return matchNormal || matchInverted;
            });
            if (matchedSize) {
                paperType = matchedSize.slug;
            }
        }

        handleUpdatePageSetup({ height, orientation, paperType });
    }

    // Force set orientation and swap dimensions if needed
    const setOrientation = (orientation: Orientation) => {
        const shouldSwap =
            (orientation === "portrait" && currentPageSetup.width > currentPageSetup.height) ||
            (orientation === "landscape" && currentPageSetup.height > currentPageSetup.width)

        if (shouldSwap) {
            const swappedSetup = {
                ...currentPageSetup,
                orientation,
                width: currentPageSetup.height,
                height: currentPageSetup.width,
            }

            setCurrentPageSetup(swappedSetup)
            updateCurrentPage(pageNumber, swappedSetup)
            return
        }

        setCurrentPageSetup(prev => ({ ...prev, orientation }))
    }

    // Remove the page from context
    const handleRemovePage = (pageIndex: number) => {
        removePage(pageIndex)
    }

    useEffect(() => {
        setCurrentPageSetup(getPageSetupDetails())
    }, [getPageSetupDetails])

    return {
        ...currentPageSetup,
        updateDesignType,
        updatePaperType,
        updateUnit,
        getDesignOptions,
        setWidth,
        setHeight,
        setOrientation,
        pageEdit,
        setPageEdit,
        removePage: handleRemovePage,
        designClassConfirmation,
        openConfirmation,
        closeConfirmation:()=>{
            setStagedDesignType(null)
            closeConfirmation()
        },
        selectDesignType,
        stagedDesignClass,
        stagedDesignPrice,
        stagedDesignType,
    }
}
