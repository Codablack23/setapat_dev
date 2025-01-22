import { Skeleton } from "antd"

export default function Loading(){
    const loaders = new Array(4).fill("").map((content,i) => `favourite-loader-${i}-${content}`)
    return (
      <section className="mt-5 mb-32">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 gap-y-5">
            {
              loaders.map((loader) => (
                <div className="" key={loader}>
                  <Skeleton.Button block
                    active
                    style={{height:"280px"}}
                  />
                  <div className="mt-2">
                    <Skeleton active paragraph={{rows:1}}/>
                  </div>
                </div>
              ))
            }
          </div>
      </section>
    )
  }